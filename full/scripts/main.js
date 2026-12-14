// Only garden events are scripted. Combat uses the same JSON as Lite.
export function setup(ctx) {
  let live = true;
  const pending = new WeakSet();
  const waiting = new Map();
  function detach(node) {
    const fn = waiting.get(node);
    if (fn) node.off("active-in-hierarchy-changed", fn);
    waiting.delete(node);
  }
  ctx.events.onDispose(() => {
    live = false;
    for (const node of waiting.keys()) detach(node);
  });
  function after(className, methodName, action) {
    ctx.unsafe.hooks.wrapMethod({
      className, methodName,
      handler({ thisArg, callNext }) {
        const value = callNext();
        if (live) action(thisArg, value);
        return value;
      }
    });
  }
  function queue(garden) {
    if (!live || !garden?.node?.activeInHierarchy || pending.has(garden)) return;
    pending.add(garden);
    // Allow the game to finish assigning water counts and positioning new slots.
    garden.scheduleOnce(() => {
      pending.delete(garden);
      const scene = garden.scene;
      if (!live || !garden.node?.activeInHierarchy || !scene ||
          scene.currentZen !== garden || scene.waiting || !garden.initialized) return;
      const blocked = [scene.shovelWindow, scene.PlantMedalsWindow, scene.mouseListener]
        .find(node => node?.active);
      const dialog = blocked || (scene.tutorialPage?.isActive && scene.tutorialPage.node);
      if (dialog && dialog.on && !waiting.has(dialog)) {
        const resume = () => { detach(dialog); queue(scene.currentZen); };
        waiting.set(dialog, resume);
        dialog.on("active-in-hierarchy-changed", resume);
      }
      if (blocked || scene.tutorialPage?.isActive) return;
      for (const slot of garden.slots) {
        // One watering action can already have taken care of adjacent plants.
        if (slot?.plant && slot.requirePar && !slot.requirePar.played) slot.fulfillRequire();
      }
    }, 0);
  }
  after("ZenGardenSlot", "addRequire", slot => queue(slot.inZen));
  after("zenGardenScene", "switchZen", (scene, result) => {
    Promise.resolve(result).then(() => queue(scene.currentZen), () => {});
  });
  after("zenGardenScene", "npc_off", scene => queue(scene.currentZen));
  // On landing the drop is fully initialized. Respect manual collection.
  after("droppingInZen", "onGroundHit", drop => {
    if (drop.node?.activeInHierarchy && !drop.collected && !drop.fadingAway)
      drop.collect();
  });
}

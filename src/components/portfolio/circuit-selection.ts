// Remember each motif's last rail, even when another motif plays in between.
// This is selection only; each section retains its visibility and timer lifecycle.
export function createCircuitPicker<T extends { asset: Element; route: string }>() {
  let previousAsset: Element | undefined;
  const previousRoutes = new Map<Element, string>();
  return (tracks: T[]): T => {
    const assets = [...new Set(tracks.map(track => track.asset))];
    const alternatives = assets.filter(asset => asset !== previousAsset);
    const pool = alternatives.length ? alternatives : assets;
    const asset = pool[Math.floor(Math.random() * pool.length)];
    const routes = tracks.filter(track => track.asset === asset);
    const fresh = routes.filter(track => track.route !== previousRoutes.get(asset));
    const choices = fresh.length ? fresh : routes;
    const track = choices[Math.floor(Math.random() * choices.length)];
    previousAsset = asset;
    previousRoutes.set(asset, track.route);
    return track;
  };
}

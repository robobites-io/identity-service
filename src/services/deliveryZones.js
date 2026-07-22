const zones = [
  { id: 'seattle-core', label: 'Seattle Core', cutoffMinutes: 35, robotFleet: 'rainier' },
  { id: 'belltown', label: 'Belltown', cutoffMinutes: 30, robotFleet: 'elliott' },
  { id: 'south-lake-union', label: 'South Lake Union', cutoffMinutes: 28, robotFleet: 'mercer' }
];

export function deliveryZones() {
  return zones.map(zone => ({ ...zone }));
}

export function preferredZone(account, requestedZone) {
  const requested = zones.find(zone => zone.id === requestedZone);
  if (requested) return requested;
  return zones.find(zone => zone.id === account?.homeZone) || zones[0];
}

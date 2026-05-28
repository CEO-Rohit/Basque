export const mockDeclinedLog = [
  {
    id: 'd1',
    guest_name: 'Kapoor Party',
    party_size: 8,
    source: 'PHONE',
    declined_at: new Date(Date.now() - 47 * 60000).toISOString(),
    wait_duration: 0,
    reason: 'FULLY_BOOKED',
    custom_note: '',
    alternative_offered: 'This Weekend',
    notification_method: ['WHATSAPP'],
    declined_by: { name: 'Rahul S.', role: 'Floor Manager' }
  },
  {
    id: 'd2',
    guest_name: 'Neha Rawat',
    party_size: 2,
    source: 'WALK_IN',
    declined_at: new Date(Date.now() - 72 * 60000).toISOString(),
    wait_duration: 22,
    reason: 'AREA_UNAVAILABLE',
    custom_note: 'Terrace closed due to weather',
    alternative_offered: 'Tomorrow Evening',
    notification_method: ['WHATSAPP', 'SMS'],
    declined_by: { name: 'Priya K.', role: 'Restaurant Manager' }
  },
  {
    id: 'd3',
    guest_name: 'Anil Desai',
    party_size: 4,
    source: 'WEBSITE',
    declined_at: new Date(Date.now() - 120 * 60000).toISOString(),
    wait_duration: 15,
    reason: 'NO_SUITABLE_TABLE',
    custom_note: '',
    alternative_offered: '',
    notification_method: ['WHATSAPP'],
    declined_by: { name: 'Rahul S.', role: 'Floor Manager' }
  }
];

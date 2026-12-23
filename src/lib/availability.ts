// Single source of truth for TCIRA's current availability status.
// Edit this file to change availability everywhere it is shown (Home and Collaborations).
// While these hold [FILL], the site asks people to write in and shows no status.
export const availability: { status: string; updated: string } = {
  // One of: 'Open' | 'Limited' | 'Closed'
  status: '[FILL: Open / Limited / Closed]',
  updated: '[FILL: date]',
};

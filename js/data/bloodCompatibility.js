export const BLOOD_COMPATIBILITY = {
  'A+':  { canDonateTo: ['A+','AB+'], canReceiveFrom: ['A+','A-','O+','O-'] },
  'A-':  { canDonateTo: ['A+','A-','AB+','AB-'], canReceiveFrom: ['A-','O-'] },
  'B+':  { canDonateTo: ['B+','AB+'], canReceiveFrom: ['B+','B-','O+','O-'] },
  'B-':  { canDonateTo: ['B+','B-','AB+','AB-'], canReceiveFrom: ['B-','O-'] },
  'AB+': { canDonateTo: ['AB+'], canReceiveFrom: ['A+','A-','B+','B-','AB+','AB-','O+','O-'] },
  'AB-': { canDonateTo: ['AB+','AB-'], canReceiveFrom: ['A-','B-','AB-','O-'] },
  'O+':  { canDonateTo: ['A+','B+','AB+','O+'], canReceiveFrom: ['O+','O-'] },
  'O-':  { canDonateTo: ['A+','A-','B+','B-','AB+','AB-','O+','O-'], canReceiveFrom: ['O-'] },
};

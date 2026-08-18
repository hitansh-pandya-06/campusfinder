export interface CampusLocation {
  name: string;
  building: string;
  zone: string;
}

export const CAMPUS_LOCATIONS: CampusLocation[] = [
  { name: 'Central Library (2nd Floor Study Area)', building: 'Central Library', zone: 'Academic' },
  { name: 'Main Student Canteen & Food Court', building: 'Student Center', zone: 'Dining' },
  { name: 'Computer Science Lab 3 (Block B)', building: 'Engineering Block B', zone: 'Academic' },
  { name: 'University Sports Complex & Gym', building: 'Sports Pavilion', zone: 'Recreation' },
  { name: 'Main Auditorium & Event Hall', building: 'Auditorium Complex', zone: 'Events' },
  { name: 'Science & Physics Laboratory 104', building: 'Science Block A', zone: 'Academic' },
  { name: 'Boys / Girls Hostel 3 Common Room', building: 'Residential Block 3', zone: 'Hostels' },
  { name: 'Bus Stand & Main Gate Security Desk', building: 'Main Gate', zone: 'Transit' },
  { name: 'Department of Electrical Engineering', building: 'Engineering Block C', zone: 'Academic' },
  { name: 'Campus Garden & Open Courtyard', building: 'Central Lawn', zone: 'Outdoor' },
];

export const QUICK_LOCATION_TAGS = [
  'Central Library',
  'Main Canteen',
  'CS Lab 3',
  'Sports Complex',
  'Main Gate',
  'Hostel Common Room',
  'Auditorium',
  'Science Block',
];

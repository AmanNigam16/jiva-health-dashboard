export const usersSeed = [
  {
    id: "1",
    name: "Alice Williams",
    initials: "AW",
    email: "alice.williams@email.com",
    phone: "+91 98765 43210",
    status: "Active",
    role: "Patient",
    userType: "Normal User",
    prime: false,
    joined: "1/15/2025",
    lastActive: "4/2/2026",
    dob: "5/15/1990",
    gender: "Female",
    bloodGroup: "O+",
    appointments: 5,
    totalOrders: 6,
    totalFamilyMembers: 10,
    totalSpent: 24500,
    address: {
      line: "Flat 301, Sunshine Apartments, MG Road",
      city: "Mumbai",
      state: "Maharashtra",
      pin: "400001",
      country: "India"
    }
  },
  {
    id: "2",
    name: "Eva Lopez",
    initials: "EL",
    email: "eva.lopez@email.com",
    phone: "+1 (555) 555-5555",
    status: "Active",
    role: "Patient",
    userType: "Normal User",
    prime: false,
    joined: "2025-07-18",
    lastActive: "2026-03-21",
    dob: "9/8/1993",
    gender: "Female",
    bloodGroup: "A+",
    appointments: 8,
    totalOrders: 6,
    totalFamilyMembers: 5,
    totalSpent: 12400
  },
  {
    id: "3",
    name: "Cecilia Smith",
    initials: "CS",
    email: "cecilia.smith@email.com",
    phone: "+1 (555) 333-3333",
    status: "Inactive",
    role: "Patient",
    userType: "Normal User",
    prime: false,
    joined: "2024-05-22",
    lastActive: "2025-12-30",
    dob: "2/11/1989",
    gender: "Female",
    bloodGroup: "B+",
    appointments: 5,
    totalOrders: 2,
    totalFamilyMembers: 3,
    totalSpent: 8500
  },
  {
    id: "4",
    name: "David Kim",
    initials: "DK",
    email: "david.kim@hospital.org",
    phone: "+1 (555) 444-4444",
    status: "Active",
    role: "Nurse",
    userType: "Support Staff",
    prime: false,
    joined: "2022-11-03",
    lastActive: "2026-03-22",
    dob: "7/21/1984",
    gender: "Male",
    bloodGroup: "AB+",
    appointments: 30,
    totalOrders: 12,
    totalFamilyMembers: 4,
    totalSpent: 18700
  },
  {
    id: "5",
    name: "Michael Brown",
    initials: "MB",
    email: "michael.brown@email.com",
    phone: "+1 (555) 222-2222",
    status: "Active",
    role: "Patient",
    userType: "Prime User",
    prime: true,
    joined: "2024-12-08",
    lastActive: "2026-03-19",
    dob: "6/18/1991",
    gender: "Male",
    bloodGroup: "O-",
    appointments: 12,
    totalOrders: 8,
    totalFamilyMembers: 13,
    totalSpent: 32100
  },
  {
    id: "6",
    name: "Sarah Wilson",
    initials: "SW",
    email: "sarah.wilson@email.com",
    phone: "+1 (555) 777-7777",
    status: "Active",
    role: "Patient",
    userType: "Prime User",
    prime: true,
    joined: "2025-01-14",
    lastActive: "2026-03-28",
    dob: "11/02/1995",
    gender: "Female",
    bloodGroup: "B-",
    appointments: 14,
    totalOrders: 9,
    totalFamilyMembers: 14,
    totalSpent: 28600
  }
];

export const ordersSeed = {
  "1": [
    {
      id: "order-1",
      section: "history",
      title: "Order #1",
      status: "Delivered",
      item: "Paracetamol 500mg - 30 tablets",
      date: "March 28, 2026",
      amount: 250
    },
    {
      id: "order-2",
      section: "history",
      title: "Order #1",
      status: "Your order is delivering",
      item: "Paracetamol 500mg - 30 capsules",
      date: "March 28, 2026",
      amount: 250
    },
    {
      id: "order-3",
      section: "history",
      title: "Order #1",
      status: "Order has been dispatched",
      item: "Paracetamol 500mg - 30 capsules",
      date: "March 28, 2026",
      amount: 250
    },
    {
      id: "booking-1",
      section: "upcoming",
      title: "General Checkup",
      status: "Confirmed",
      item: "Dr. Sarah Johnson",
      date: "4/5/2026",
      time: "10:00 AM",
      amount: 250,
      icon: "stethoscope"
    },
    {
      id: "booking-2",
      section: "upcoming",
      title: "Complete Blood Count",
      status: "Scheduled",
      item: "Paracetamol 500mg - 30 capsules",
      date: "March 28, 2026",
      amount: 250,
      icon: "lab"
    },
    {
      id: "booking-3",
      section: "past",
      title: "Order #1",
      status: "Your order has been delivered.",
      item: "City Ambulance Service",
      date: "3/20/2026",
      time: "02:15 PM",
      amount: 250,
      icon: "ambulance"
    }
  ]
};

export const paymentsSeed = {
  "1": [
    {
      id: "pay-1",
      title: "Consultation Fee",
      status: "Completed",
      item: "Paracetamol 500mg - 30 tablets",
      date: "March 28, 2026",
      detailAmount: 250,
      amount: 150
    },
    {
      id: "pay-2",
      title: "Lab Test",
      status: "Completed",
      item: "Paracetamol 500mg - 30 capsules",
      date: "March 28, 2026",
      detailAmount: 250,
      amount: 80
    },
    {
      id: "pay-3",
      title: "Medicine Order",
      status: "Pending",
      item: "Paracetamol 500mg - 30 capsules",
      date: "March 28, 2026",
      detailAmount: 250,
      amount: 45
    }
  ]
};

export const familySeed = {
  "1": [
    {
      id: "family-1",
      name: "John Williams",
      initials: "EL",
      relation: "Son",
      phone: "+1 (555) 111-1112",
      dob: "3/20/1988"
    },
    {
      id: "family-2",
      name: "John Williams",
      initials: "EL",
      relation: "Brother",
      phone: "+1 (555) 111-1112",
      dob: "3/20/1988"
    },
    {
      id: "family-3",
      name: "John Williams",
      initials: "EL",
      relation: "Father",
      phone: "+1 (555) 111-1112",
      dob: "3/20/1988"
    }
  ]
};

export const addressesSeed = {
  "1": [
    {
      id: "addr-1",
      type: "Home",
      isDefault: true,
      line: "Flat 301, Sunshine Apartments, MG Road",
      city: "Mumbai",
      state: "Maharashtra",
      pin: "400001",
      country: "India"
    },
    {
      id: "addr-2",
      type: "Home",
      isDefault: false,
      line: "Flat 301, Sunshine Apartments, MG Road",
      city: "Mumbai",
      state: "Maharashtra",
      pin: "400001",
      country: "India"
    }
  ]
};

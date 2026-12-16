export type Employee = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export type TeamDetails = {
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  teamSize: string;
  employees: Employee[];
};

export type Child = {
  fullName: string; // e.g., "Juan Rodriguez"
  dateOfBirth: string; // e.g., "01/15/2015"
};

export type FamilyBackground = {
  spouseSurname: string;
  spouseFirstName: string;
  spouseMiddleName: string;
  spouseOccupation: string;
  spouseEmployer: string;
  spouseBusinessAddress: string;
  spouseTelephone: string;
  fatherName: string;
  motherName: string;
  children?: Child[];
};

export type PersonalInformation = {
  surname?: string;
  firstName?: string;
  middleName?: string;
  dateOfBirth?: string;
  placeOfBirth?: string;
  sex?: string;
  civilStatus: string;
  height: string;
  weight: string;
  bloodType: string;
  gsisID: string;
  pagibigID: string;
  philhealthID: string;
  sssNo: string;
  tinNo: string;
  agencyEmployeeNo: string;
  citizenship: string;
  residentialAddress: string;
  permanentAddress: string;
  telephone: string;
  mobile: string;
  email: string;
};

export type EducationalBackground = {
  level: string;
  school: string;
  degree: string;
  from: string;
  to: string;
  unitsEarned: string;
  yearGraduated: string;
  honors: string;
};
export type CivilServiceEligibility = {
  eligibility: string;
  rating: string;
  examDate: string;
  examPlace: string;
  licenseNumber: string;
  validity: string;
};
export type WorkExperience = {
  from: string;
  to: string;
  position: string;
  department: string;
  salary: number;
  payGrade: string;
  appointmentStatus: string;
  govService: string;
};

export type VoluntaryWork = {
  organization: string;
  from: string;
  to: string;
  hours: number;
  position: string;
};

export type TrainingProgram = {
  title: string;
  from: string;
  to: string;
  hours: number;
  type: string;
  conductedBy: string;
};

export type OtherInformation = {
  skills: string;
  recognition: string;
  membership: string;
};

export type Employee = {
  id: string;
  employeeID: string;
  employeeName: string; // full name
  department: string;
  position: string;
  salary: number; // monthly salary
  status: string;
  separationType?: string; // optional, e.g., Resigned, Terminated

  personalInformation?: PersonalInformation;
  familyBackground?: FamilyBackground;
  educationalBackground?: EducationalBackground[];
  civilServiceEligibility?: CivilServiceEligibility[];
  workExperience?: WorkExperience[];
  voluntaryWork?: VoluntaryWork[];
  trainingPrograms?: TrainingProgram[];
  otherInformation?: OtherInformation[];
};

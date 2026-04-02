export type CtfUser = {
  id: number;
  username: string;
  password: string;
  displayName: string;
  email: string;
};

export const USERS: CtfUser[] = [
  {
    id: 1,
    username: "Aeris.Valtor",
    password: "Valtor_1982",
    displayName: "Aeris Valtor",
    email: "aerisvaltor@defense.alteria.gov",
  },
];

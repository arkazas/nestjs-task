export type StoredUser = {
  id: number;
  name: string;
  passwordHash: string;
};

export type PublicUser = {
  id: number;
  name: string;
};


export interface UserAddress {
  line1: string;
  line2?: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface UserProfile {
  auth0Id: string;
  name: string;
  email: string;
  address?: UserAddress;
  theme: "light" | "dark";
  createdAt: Date;
  updatedAt: Date;
}

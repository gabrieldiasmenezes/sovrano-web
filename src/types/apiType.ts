export type User={
    name:string;
    email:string;
    phone:string;
    userRole:string;
}
export type NewUser={
    name:string;
    email:string;
    phone:string;
    password:string;
}


export type ReservationStatus = "Pending" | "Confirmed" | "Canceled";

export type Reservation= {
  id: number;
  date: string;
  time: string;
  guests: number;
  status: ReservationStatus;
}



export type Property = {
  id: string;
  title: string;
  description: string;
  location: 'Ikeja' | 'Lekki' | 'Yaba' | 'Surulere' | 'Ajah' | 'Ikorodu';
  price: number;
  apartmentType: 'Self-contained' | '1-bedroom' | '2-bedroom' | '3-bedroom' | 'Duplex';
  imageIds: string[];
  status: 'Available' | 'Rented';
  amenities: string;
  proximityToPublicTransportation: string;
  proximityToLandmarks: string;
};

export enum IceLevel {
  NORMAL = '正常冰',
  LESS = '少冰',
  HALF = '半冰',
  LITTLE = '微冰',
  NONE = '去冰'
}

export enum SugarLevel {
  NORMAL = '全糖',
  LESS = '少糖',
  HALF = '半糖',
  LITTLE = '微糖',
  NONE = '無糖'
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface OrderFormState {
  name: string;
  phone: string;
  email: string;
  drinkId: string;
  ice: IceLevel;
  sugar: SugarLevel;
  notes: string;
}

export interface SubmitResponse {
  success: boolean;
  message: string;
}

export interface OrderHistoryItem {
  time: string;
  name: string;
  phone: string;
  email: string;
  drink: string;
  ice: string;
  sugar: string;
  notes: string;
}
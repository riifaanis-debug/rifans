
export interface SignatureData {
  dataUrl: string;
  timestamp: string;
  name: string;
}

export interface ContractInfo {
  article5: string[];
  article7: string;
  article8: string[];
  partyOne: {
    name: string;
    date: string;
    stampUrl: string;
  };
  partyTwo: {
    name: string;
    date: string;
  };
}

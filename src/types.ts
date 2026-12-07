export interface Artwork {
  id: string;
  title: string;
  artist: string;
  artistHandle: string;
  artistAvatar: string;
  image: string;
  priceEth: number;
  priceUsd: number;
  highestBidEth?: number;
  likes: number;
  isLiked: boolean;
  category: '3D Art' | 'Abstract' | 'Minimalism' | 'Fantasy' | 'Sculpture' | 'Botanical';
  description: string;
  edition: string;
  bidsCount: number;
  contractAddress: string;
  tokenStandard: string;
  dimensions?: string;
  createdYear?: string;
}

export interface Artist {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  coverImage: string;
  itemsCount: string;
  followers: string;
  bio: string;
  verified: boolean;
  totalSalesEth: string;
  featuredArtworkId?: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  itemsCount: string;
  image: string;
  growthRate: string;
  floorEth: number;
  description: string;
}

export interface WalletState {
  isConnected: boolean;
  address: string;
  balanceEth: number;
  provider: 'MetaMask' | 'Coinbase' | 'Phantom' | 'WalletConnect' | null;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  message?: string;
}

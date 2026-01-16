export interface Club {
  id: string;
  name: string;
  country: string;
  league: string;
  stadium: string;
  logo: string;
}

export const clubs: Club[] = [
  {
    id: "palmeiras",
    name: "Sociedade Esportiva Palmeiras",
    country: "Brasil",
    league: "Brasileirão Série A",
    stadium: "Allianz Parque",
    logo: "/logos/palmeiras.svg"
  },
  {
    id: "flamengo",
    name: "Clube de Regatas do Flamengo",
    country: "Brasil",
    league: "Brasileirão Série A",
    stadium: "Maracanã",
    logo: "/logos/flamengo.svg"
  },
  {
    id: "corinthians",
    name: "Sport Club Corinthians Paulista",
    country: "Brasil",
    league: "Brasileirão Série A",
    stadium: "Neo Química Arena",
    logo: "/logos/corinthians.svg"
  },
  {
    id: "saopaulo",
    name: "São Paulo Futebol Clube",
    country: "Brasil",
    league: "Brasileirão Série A",
    stadium: "MorumBIS",
    logo: "/logos/saopaulo.svg"
  },
  {
    id: "arsenal",
    name: "Arsenal FC",
    country: "Inglaterra",
    league: "Premier League",
    stadium: "Emirates Stadium",
    logo: "/logos/arsenal.svg"
  },
  {
    id: "barcelona",
    name: "FC Barcelona",
    country: "Espanha",
    league: "La Liga",
    stadium: "Spotify Camp Nou",
    logo: "/logos/barcelona.svg"
  }
];

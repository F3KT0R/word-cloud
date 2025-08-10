export interface Topic {
    id: string;
    label: string;
    volume: number;
    type: string;
    sentiment: {
        positive?: number;
        neutral?: number;
        negative?: number;
    };
    sentimentScore: number;
    burst: number;
    pageType: {
        video?: number;
    };
    queries: string[];
}

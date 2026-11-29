export interface GenshinEvent {
    id: number;
    name: string;
    description?: string;
    image_url?: string;
    start_time: number | null;
    end_time: number | null;
    special_reward: GenshinReward[];
}

export interface GenshinReward {
    id: number;
    name: string;
    count: number;  
}
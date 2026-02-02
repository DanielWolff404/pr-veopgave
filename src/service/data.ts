export type Names = {
    id: number;
    name: string;
    lastname: string | null;
    email: number | null;
    password: number | null;
    image: string;
    paragraph: string;
    content: string;
    description: string;
};


export const getData = async (): Promise<Names[]> => {
    // Use relative URL for production compatibility
    const baseUrl = process.env.NODE_ENV === 'production' 
        ? 'https://avanceret-frontend.vercel.app'
        : 'http://localhost:3000';
    
    const res = await fetch(`${baseUrl}/api/supa`);

    if(!res.ok){
        throw new Error('Failed to fetch data');
    };

    const json = await res.json();
    return json.data;
}

export const getQueryData = async (id: string | null )=> {

    // Fix: Should check if id is null, not if id exists
    if (!id) {
        throw new Error('Invalid ID - ID is required');
    }

    // Use relative URL for production compatibility  
    const baseUrl = process.env.NODE_ENV === 'production' 
        ? 'https://avanceret-frontend.vercel.app'
        : 'http://localhost:3000';

    const res = await fetch(`${baseUrl}/api/supa/${id}`, {cache: 'no-store'});

    if(!res.ok){ throw new Error('Failed to fetch data');};
    
    const json = await res.json();

    return json.data;
}
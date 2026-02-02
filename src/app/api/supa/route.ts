import { NextResponse, NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";




const supabase = createClient(

    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);


export const GET = async (req: NextRequest) => {


const { data, error } = await supabase
.from('opgavaAF')
.select(`id, name, lastname, image, description, paragraph, content`)
.order('id', { ascending: false });

if (error == null ) return NextResponse.json({ data });

return NextResponse.json({ error: error.message });

}
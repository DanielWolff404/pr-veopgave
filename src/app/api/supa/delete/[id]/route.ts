import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";


const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface DeleteContext {
    params: Promise<{ id: string }>;
}


export const DELETE = async (req: NextRequest, context: DeleteContext) => {

    const { id } = await context.params;

    const numericId = Number(id);

    // Check if id is a valid number and greater than 0
    if (isNaN(numericId) || numericId <= 0) {
        return NextResponse.json(
            { error: 'Invalid id - must be a positive number' },
            { status: 400 }
        );
    }

// supabase delete item by id
const { error } = await supabase
    .from('opgavaAF')
    .delete()
    .eq('id', numericId);

if (error) {
    return NextResponse.json(
        { error: error.message },
        { status: 500 }
    );
}

return NextResponse.json({ message: `Item ${numericId} blev slettet` });

}   



    
import { NextResponse, NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

interface QueryContext {
    params: Promise<{ id: string;}>;
}

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const GET = async (_req: NextRequest, context: QueryContext) => {

    const { id } = await context.params;

    const { data, error } = await supabase
        .from('opgavaAF')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
}

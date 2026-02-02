import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';


const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface UpdateContext {
    params: Promise<{ id: string }>;
}
interface UpdateFields {
    name?: string;
    lastname?: string;
}


export const PUT = async (req: NextRequest, context: UpdateContext) => {

    try {

   
    const { id } = await context.params;
    const numericId = Number(id);
    const body = await req.json();

        
    const updateDate: Partial<UpdateFields> = {};

    const fields:(keyof UpdateFields)[] = ['name', 'lastname'];


    fields.forEach((fields) =>{
        const val = body?.[fields];
        if (val !== undefined) {
            updateDate[fields] = val;
        }
    });

  if (Object.keys(updateDate).length === 0) {

        return NextResponse.json(
            {error: 'No valid fields to update'  }, 
            { status: 400
        })
    }



    const {data, error} = await supabase
    .from('testarea')
    .update(updateDate)
    .eq('id', numericId)
    .select("*");

    if (error) throw error;

    if (data.length === 0) {

        return NextResponse.json(
            { error: 'Item not found' },
            { status: 404 }
        );
    }


    return NextResponse.json(
        { message: `Item ${numericId} opdateret`,
         data: data[0] 
        });
        


    } catch (error) {

        const msg = error instanceof Error ? error.message : String(error);
        console.error('Error updating item:', msg);
   
        return NextResponse.json(
           { error: "Der skete en fejl under opdatering af item: " },
        { status: 500 }
        );
    }
  

}


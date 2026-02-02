import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const POST = async (req: NextRequest) => {
    try {
        const data = await req.json();

        // Handle both single object and array of objects
        const items = Array.isArray(data) ? data : [data];
        const insertData = items.map(item => ({
            name: item.name,
            lastname: item.lastname || null, // Handle missing lastname
            email: item.email || null, // Handle email field
            password: item.password || null, // Handle password field
            image: item.image || item.img || null, // Handle both 'image' and 'img' fields
            description: typeof item.description === 'object' 
            ? JSON.stringify(item.description) 
            : item.description || null, // Convert object to JSON string
            paragraph: item.paragraph || (item.description?.paragraph) || null, // Handle paragraph field from nested description
            content: item.content 
            ? (typeof item.content === 'object' ? JSON.stringify(item.content) : item.content.toString())
            : (item.description?.content ? JSON.stringify(item.description.content) : null) // Handle content field as text
        }));

        const { data: insertedData, error } = await supabase
            .from('opgavaAF')  // Correct table name!
            .insert(insertData)
            .select(); // Add select() to return the inserted data

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ 
            success: true, 
            data: insertedData 
        }, { status: 201 });

    } catch (err) {
        return NextResponse.json({ 
            error: "Failed to process request",
            details: err 
        }, { status: 500 });
    }
}

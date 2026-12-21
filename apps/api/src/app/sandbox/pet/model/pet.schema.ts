import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type CatDocument = HydratedDocument<Pet>;

@Schema()
export class Pet {
    @Prop()
    public name!: string;

    @Prop()
    public age!: number;

    @Prop()
    public species!: string;
}

export const PetSchema = SchemaFactory.createForClass(Pet);
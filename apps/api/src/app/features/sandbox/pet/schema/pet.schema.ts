import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type CatDocument = HydratedDocument<Pet>;

@Schema()
export class Pet {
    @Prop({ type: String })
    public name!: string;

    @Prop({ type: Number })
    public age!: number;

    @Prop({ type: String })
    public species!: string;
}

export const PetSchema = SchemaFactory.createForClass(Pet);
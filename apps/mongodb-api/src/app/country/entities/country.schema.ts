import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type CountryDocument = HydratedDocument<Country>;

@Schema()
export class Country {
    @Prop({ type: String, required: true })
    public name!: string;

    @Prop({ type: String, required: true })
    public capital!: string;

    @Prop({ type: String, })
    public flag!: string;
}

export const CountrySchema = SchemaFactory.createForClass(Country);
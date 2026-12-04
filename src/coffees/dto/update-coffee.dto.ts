//Change import PartialType code from nestjs mapped-types to nestjs swagger
//import { PartialType } from "@nestjs/mapped-types";
import { PartialType} from "@nestjs/swagger";
import { CreateCoffeeDto } from "./create-coffee.dto.js";

export class UpdateCoffeeDto extends PartialType(CreateCoffeeDto){}

// Obsolete code to using PartialType from nestjs mapped-types
// export class UpdateCoffeeDto {
//     readonly name?: string;
//     readonly brand?: string;
//     readonly flavors?: string[];
// }
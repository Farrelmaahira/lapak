import { z } from "zod";

const parsedAmount = z.string().transform((text) => Number(text.replaceAll(".", "")));

export default parsedAmount;

import { defineType, type SchemaTypeDefinition } from "sanity";
import { blockContent } from "./blockContent";
import { ExperienceBanner } from "./experience";
import { about } from "./aboutUs";
import { serviceItems } from "./serviceItems";
import { blogTypes } from "./blogTypes";
import { blogWriter } from "./blogWriters";
import { blogs } from "./blogs";
import { TeamMembers } from "./teamItems";
import { Projects } from "./projects";
import { clients } from "./clients";
import { Faq } from "./faq";
import { contactSubmissions } from "./contactSubmissions";
import FAQ from "@/components/ui/faq";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContent,
    ExperienceBanner,
    about,  
    clients,
    serviceItems,
    Projects,
    TeamMembers,
    blogs,
    blogTypes,
    blogWriter,
    Faq,
    contactSubmissions
  ],
};

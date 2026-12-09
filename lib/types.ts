import { Document, Block, Inline, Text } from "@contentful/rich-text-types";

export interface ContentfulAsset {
  sys: {
    id: string;
  };
  url: string;
  description?: string;
}

export interface ContentfulAuthor {
  name: string;
  profilePicture?: {
    url: string;
  };
}

export interface ContentfulContent {
  json: Document;
  links: {
    assets: {
      block: ContentfulAsset[];
    };
  };
}

export interface ContentfulPost {
  slug: string;
  title: string;
  coverImage: {
    url: string;
    description?: string;
  };
  heroImage: {
    url: string;
    description?: string;
  };
  date: string;
  author: {
    name: string;
    profilePicture: {
      url: string;
    };
  };
  excerpt: string;
  content: {
    json: Document;
    links: {
      assets: {
        block: {
          sys: {
            id: string;
          };
          url: string;
          description: string;
        }[];
      };
    };
  };
}

export interface ContentfulPage {
  slug: string;
  title: string;
  introduction?: string;
  content: ContentfulContent;
  heroImage?: {
    url: string;
    description?: string;
  };
  coverImage?: {
    url: string;
    description?: string;
  };
  leftTextColumn?: string;
  rightVideoColumn?: ContentfulContent;
}

export interface ContentfulIngredient {
  sys: {
    id: string;
  };
  name: string;
  image?: {
    url: string;
    description?: string;
  };
  quantity?: string;
  unit?: string;
}

export interface RecipeIngredientLine {
  id: string;
  name: string;
  quantity?: string;
  unit?: string;
  image?: {
    url: string;
    description?: string;
  };
}

export interface ContentfulRecipeIngredient {
  sys: {
    id: string;
  };
  quantity?: string;
  unit?: string;
  ingredient?: {
    name: string;
    image?: {
      url: string;
      description?: string;
    };
  } | null;
}

export interface ContentfulRecipe {
  sys?: {
    id: string;
  };
  slug: string;
  title: string;
  category?: string;
  mealType?: string;
  difficultyLevel?: string;
  preparationTime?: string;
  heroImage?: {
    url: string;
    description?: string;
  };
  imagesCollection?: {
    items: {
      url: string;
      description?: string;
    }[];
  };
  steps?: string[];
  blogText?: {
    json: Document;
    links: {
      assets: {
        block: {
          sys: {
            id: string;
          };
          url: string;
          description: string;
        }[];
      };
    };
  };
  instructions?: {
    json: Document;
    links: {
      assets: {
        block: {
          sys: {
            id: string;
          };
          url: string;
          description: string;
        }[];
      };
    };
  };
  ingredients?: RecipeIngredientLine[];
  recipeIngredientsCollection?: {
    items: Array<ContentfulRecipeIngredient | null>;
  };
  ingredientsCollection?: {
    items: Array<ContentfulIngredient | null>;
  };
  preparationSteps?: {
    json: Document;
    links: {
      assets: {
        block: {
          sys: {
            id: string;
          };
          url: string;
          description: string;
        }[];
      };
    };
  };
}

export interface ContentfulResponse<T> {
  data: {
    postCollection?: {
      items: T[];
    };
    pageCollection?: {
      items: T[];
    };
    recipesCollection?: {
      items: T[];
    };
  };
}

// Helper types for rich text content
export type RichTextNode = Block | Inline | Text;
export type RichTextBlock = Block;
export type RichTextInline = Inline;
export type RichTextText = Text;

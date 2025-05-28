import type { Schema, Struct } from '@strapi/strapi';

export interface BlogBodyPicture extends Struct.ComponentSchema {
  collectionName: 'components_blog_body_pictures';
  info: {
    description: '';
    displayName: 'Picture';
    icon: 'picture';
  };
  attributes: {
    Pic: Schema.Attribute.Media<'images', true>;
  };
}

export interface BlogBodyQuote extends Struct.ComponentSchema {
  collectionName: 'components_blog_body_quotes';
  info: {
    description: '';
    displayName: 'Quote';
    icon: 'quote';
  };
  attributes: {
    QuoteAuthor: Schema.Attribute.String;
    QuoteBody: Schema.Attribute.Text;
  };
}

export interface BlogBodyText extends Struct.ComponentSchema {
  collectionName: 'components_blog_body_texts';
  info: {
    description: '';
    displayName: 'Paragraph';
    icon: 'pencil';
  };
  attributes: {
    ParagraphBody: Schema.Attribute.Text & Schema.Attribute.Required;
    ParagraphImage: Schema.Attribute.Media<'images'>;
    ParagraphTitle: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blog-body.picture': BlogBodyPicture;
      'blog-body.quote': BlogBodyQuote;
      'blog-body.text': BlogBodyText;
    }
  }
}

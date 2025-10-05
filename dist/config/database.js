import { DataSource } from 'typeorm';
import { User } from '../models/entities/UserEntity.js';
import { Category } from '../models/entities/Category.js';
import { Post } from '../models/entities/Post.js';
import { Tag } from '../models/entities/Tag.js';
import { PostTag } from '../models/entities/PostTag.js';
import { Comment } from '../models/entities/Comment.js';
import { Media } from '../models/entities/Media.js';
import { Subscriber } from '../models/entities/Subscriber.js';
import { PostReaction } from '../models/entities/PostReaction.js';
import { SearchQuery } from '../models/entities/SearchQuery.js';
import { PageView } from '../models/entities/PageView.js';
import { RelatedPost } from '../models/entities/RelatedPost.js';
import { PostRevision } from '../models/entities/PostRevision.js';
import { SocialShare } from '../models/entities/SocialShare.js';
export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'postgres', // Use default postgres database
    synchronize: process.env.NODE_ENV === 'development',
    logging: process.env.NODE_ENV === 'development',
    entities: [
        User,
        Category,
        Post,
        Tag,
        PostTag,
        Comment,
        Media,
        Subscriber,
        PostReaction,
        SearchQuery,
        PageView,
        RelatedPost,
        PostRevision,
        SocialShare,
    ],
    migrations: ['dist/migrations/*.js'],
    subscribers: ['dist/subscribers/*.js'],
});
export default AppDataSource;

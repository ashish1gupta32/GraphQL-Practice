import { books, authors } from './db.js';

export const resolvers = {
    Query: {
        books: () => books,
        authors: () => authors,
        book: (_, args) => {
            const book = books.find((book) => book.id === args.id);
            if (args.authorId && book && book.authorId !== args.authorId) {
                return null;
            }
            return book;
        },
        author: (_, args) => authors.find((author) => author.id === args.id),
    },
    Book: {
        author: (parent) => authors.find((author) => author.id === parent.authorId),
    },
    Author: {
        books: (parent) => books.filter((book) => book.authorId === parent.id),
    },
    Mutation: {
        addBook: (_, args) => {
            const newBook = {
                id: String(books.length + 1),
                title: args.title,
                authorId: args.authorId,
            };
            books.push(newBook);
            return newBook;
        },
        addAuthor: (_, args) => {
            const newAuthor = {
                id: String(authors.length + 1),
                name: args.name,
            };
            authors.push(newAuthor);
            return newAuthor;
        },
    },
};

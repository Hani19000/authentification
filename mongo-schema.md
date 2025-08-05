# Schéma des collections MongoDB (NoSQL)

### User
- _id: ObjectId
- username: String
- email: String
- password: String

### Post (exemple)
- _id: ObjectId
- authorId: ObjectId (référence à User)
- title: String
- content: String

### Role (optionnel)
- _id: ObjectId
- name: String


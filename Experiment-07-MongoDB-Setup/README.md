\# Experiment 07: MongoDB Database and Collection Setup



\*\*Name:\*\* SHUBHAM YADAV  

\*\*Roll Number:\*\* 2500320310122  

\*\*Branch:\*\* ECE



\## Aim

To create a MongoDB database named `studentDB` and a collection named `students`.



\## Software Requirements

\- MongoDB Server

\- MongoDB Shell (mongosh)



\## Procedure

1\. Started the MongoDB Server.

2\. Connected to MongoDB using mongosh.

3\. Created and selected the `studentDB` database.

4\. Created the `students` collection.

5\. Inserted a sample student document.

6\. Retrieved the document using the find() command.

7\. Verified the database and collection.



\## Commands Used



```javascript

use studentDB



db.createCollection("students")



db.students.insertOne({

&#x20; rollNo: "ECE001",

&#x20; name: "Aarav Sharma",

&#x20; age: 20,

&#x20; branch: "ECE"

})



db.students.find()



show dbs



show collections


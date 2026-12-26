\# Experiment 08: MongoDB CRUD Operations Using mongosh



\## Student Details

\- Name: SHUBHAM YADAV

\- Roll Number: 2500320310122

\- Branch: ECE



\## Aim

To perform Create, Read, Update and Delete (CRUD) operations on a MongoDB collection using mongosh.



\## Technologies Used

\- MongoDB

\- MongoDB Shell (mongosh)



\## Procedure

1\. Connect to MongoDB using mongosh.

2\. Switch to the studentDB database.

3\. Insert five student documents using insertMany().

4\. Retrieve all records using find().

5\. Find students older than 20 using the $gt operator.

6\. Update a student's age using updateOne() and $set.

7\. Verify the updated record.

8\. Delete one student using deleteOne().

9\. Verify the remaining records.



\## Operations Performed



\### 1. Insert Records

```javascript

db.students.insertMany(\[

&#x20; { rollNo: "ECE002", name: "Rahul Kumar", age: 21, branch: "ECE" },

&#x20; { rollNo: "ECE003", name: "Priya Sharma", age: 22, branch: "ECE" },

&#x20; { rollNo: "ECE004", name: "Aman Verma", age: 19, branch: "ECE" },

&#x20; { rollNo: "ECE005", name: "Neha Singh", age: 23, branch: "ECE" },

&#x20; { rollNo: "ECE006", name: "Rohit Yadav", age: 20, branch: "ECE" }

])

```



\### 2. Read Records

```javascript

db.students.find()

db.students.find({ age: { $gt: 20 } })

```



\### 3. Update Record

```javascript

db.students.updateOne(

&#x20; { rollNo: "ECE002" },

&#x20; { $set: { age: 22 } }

)

```



\### 4. Delete Record

```javascript

db.students.deleteOne({ rollNo: "ECE004" })

```



\### 5. Count Remaining Records

```javascript

db.students.countDocuments()

```



\## Output

\- Five student documents


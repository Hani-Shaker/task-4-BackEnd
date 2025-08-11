    const mongodb = require ('mongodb')
    const mongoClient = mongodb.MongoClient
    const connectionUrl = 'mongodb://127.0.0.1:27017'
    const dbname = "dataPersons"

    mongoClient.connect(connectionUrl , (error,res) =>{
        if(error){
            return  console.log('error has occured')
        }
        console.log('All Perf')

        const db = res.db(dbname)

        db.collection('users').insertOne({
            name : 'Hani',
            age : 30
        },(error , data) => {
            if(error){
                console.log('Unable to insert Data')
            }
        })

        db.collection('users').insertOne({
            name : 'nady',
            age : 23
        },(error , data) => {
            if(error){
                console.log('Unable to insert Data')
            }
        })

        //////////////////////////////////////////////////////////////
        db.collection ('users').insertMany(
            [ {
                name: 'kareem',
                age: 27
            },
            {
                name: 'adel',
                age: 27
            },
            {
                name: 'fady',
                age: 30
            },
            {
                name: 'sara',
                age: 31
            },
            {
                name: 'zaki',
                age: 27
            },
            {
                name: 'shika',
                age: 24
            },
            {
                name: 'mira',
                age: 24
            },
            {
                name: 'esraa',
                age: 27
            },
            {
                name: 'hani',
                age: 27
            },
            {
                name: 'aya',
                age: 31
            }] , (error,data)=>{
                if(error){
                    console.log('Unable to insert data')
                }
            } 
        )
      ///////////////////////////////////////////////////////////////////


      db.collection('users').find({age:27}).toArray((error , users)=>{
        if (error) {
            return console.log('error has occured')
        }
        console.log(users)
      })
      db.collection('users').find({age:27}).limit(3).toArray((error , users)=>{
        if (error) {
            return console.log('error has occured')
        }
        console.log(users)
      })
    //   /////////////////////////////////////////////////////////////////////

     db.collection("users").updateOne({_id:mongodb.ObjectId("689a4485d46dfd53efea5954")},{
        $set:{name: "Osama" },
        $inc:{age:1}
     }).
     then((data)=>{console.log("good")})
     .catch((error)=> {console.log(error)})
     db.collection("users").updateOne({_id:mongodb.ObjectId("689a4485d46dfd53efea5955")},{
        $set:{name: "Nabel" },
        $inc:{age:1}
     }).
     then((data)=>{console.log("good")})
     .catch((error)=> {console.log(error)})
     db.collection("users").updateOne({_id:mongodb.ObjectId("689a4485d46dfd53efea5956")},{
        $set:{name: "Rady" },
        $inc:{age:1}

     }).
     then((data)=>{console.log("good")})
     .catch((error)=> {console.log(error)})
     db.collection("users").updateOne({_id:mongodb.ObjectId("689a4485d46dfd53efea5957")},{
        $set:{name: "Samira" },
        $inc:{age:1}
     }).
     then((data)=>{console.log("good")})
     .catch((error)=> {console.log(error)})

  
    /////////////////////////////////////////////////////////////////////

    db.collection('users').updateMany({},{
        $inc: {age: 10}
    }).
    then((data1)=>{console.log(data1.modifiedCount)})
    .catch((error)=> {console.log(error)})

    db.collection('users').deleteMany({age:41})
    .then((data1)=>{console.log(data1.deletedCount)})
   .catch((error)=> {console.log(error)})

})



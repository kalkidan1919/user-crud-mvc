const users=[{id:1,name:"kal",age:20,phone:"0976169253"},
{ id: 2, name: "Betsi", age: 15, phone: "987654321" }
]
const getAllUsers=(req,res)=>{
    res.status(200).json(users);
}

const createUser=(req,res)=>{
   const newUser = {
     id: users.length + 1,
     name: req.body.name,
     age: req.body.age,
     phone: req.body.phone
   };
   users.push(newUser);
   res.status(201).json(newUser);
}
const getUserById=(req,res)=>{
    const id=parseInt(req.params.id);
    const user=users.find(u=>u.id===id);
    if(!user){
        return res.status(404).json({message:"user not found"})
    }
    res.status(200).json(user);

}
const updateUserAge=(req,res)=>{
    const id = parseInt(req.params.id);
    const user = users.find((u) => u.id === id);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    user.age=req.body.age;
    res.status(200).json(user);
    
};
const updateUserName = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  user.name = req.body.name;
  res.status(200).json(user);
};
const updatePhoneNumber = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  user.phone = req.body.phone;
  res.status(200).json(user);
};
const updateUserData=(req,res)=>{
    const id=parseInt(req.params.id);
    const userIndex=users.findIndex(u=>u.id===id);
    if (userIndex === -1) {
      return res.status(404).json({ message: "User not found" });
    }
    users[userIndex]={id,...req.body};
    res.status(200).json(users[userIndex]);
}
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex((u) => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  const deletedUser = users.splice(userIndex, 1);
  res.status(200).json(deletedUser[0]);
};

module.exports = {
  getAllUsers,
  createUser,
  getUserById,
  updateUserAge,
  updateUserName,
  updatePhoneNumber,
  updateUserData,
  deleteUser,
};
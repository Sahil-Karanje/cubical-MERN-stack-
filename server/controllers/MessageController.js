import Message from "../models/Message.js";

export const addMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const userId = req.user.id;
    const newMessage = await Message.create({
      name,
      email,
      subject,
      message,
      userId,
      reply:""
    });

    res.status(201).json({
      message: "Message added successfully!",
      Message: {
        id: newMessage._id,
        name: newMessage.name,
        email: newMessage.email,
        subject: newMessage.subject,
        message: newMessage.message,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const messageData = await Message.find({ userId });
    if (!messageData) res.status(401).json({ message: "no messages found" });

    res.status(200).json({ messageData: messageData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllMessages = async (req, res) => {
  try {
    const messageData = await Message.find();
    if (!messageData) res.status(401).json({ message: "no messages found" });

    res.status(200).json({ messageData: messageData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendReply = async (req, res) => {
  const { reply } = req.body;
  try {
    const updatedMsg = await Message.findByIdAndUpdate(
      req.params.id,
      { reply },
      { new: true }
    );
    res.json(updatedMsg);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

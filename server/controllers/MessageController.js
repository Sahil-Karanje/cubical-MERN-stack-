import {
  createMessageService,
  getAllMessagesService,
  getMessagesByUserService,
  sendReplyService,
} from "../services/messageServices.js";

// ✅ Create message
export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const userId = req.user.id; // from protect middleware

    const newMessage = await createMessageService({
      name,
      email,
      subject,
      message,
      userId,
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: newMessage,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Get all messages (admin only)
export const getAllMessages = async (req, res) => {
  try {
    const messages = await getAllMessagesService();
    res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

// Send reply
export const sendReply = async (req, res) => {
  try {
    const { reply } = req.body;
    const { id } = req.params; // message id

    const updatedMessage = await sendReplyService(id, reply);

    if (!updatedMessage) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }

    res.status(200).json({
      success: true,
      message: "Reply sent successfully",
      data: updatedMessage,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};

export const getUserMessages = async (req, res) => {
  try {
    const userId = req.user.id; // from protect middleware
    const messages = await getMessagesByUserService(userId);

    if (!messages.length) {
      return res.status(404).json({
        success: false,
        message: "No messages found for this user",
      });
    }

    res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
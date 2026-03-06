import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  type Message = {
    name : Text;
    email : Text;
    message : Text;
  };

  let messages = List.empty<Message>();
  let admin : Principal = Principal.fromText("bkyz2-fmaaa-aaaaa-qaaaq-cai");

  public shared ({ caller }) func submitMessage(name : Text, email : Text, message : Text) : async () {
    let newMessage : Message = {
      name;
      email;
      message;
    };
    messages.add(newMessage);
  };

  public query ({ caller }) func getAllMessages() : async [Message] {
    if (caller != admin) { Runtime.trap("Unauthorized") };
    messages.toArray();
  };
};

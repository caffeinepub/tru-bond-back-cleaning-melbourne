import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Int "mo:core/Int";

actor {
  type ServiceType = {
    #houseCleaning;
    #bondCleaning;
    #carpetCleaning;
    #endOfLeaseCleaning;
  };

  module ServiceType {
    public func toText(serviceType : ServiceType) : Text {
      switch (serviceType) {
        case (#houseCleaning) { "House Cleaning" };
        case (#bondCleaning) { "Bond Cleaning" };
        case (#carpetCleaning) { "Carpet Cleaning" };
        case (#endOfLeaseCleaning) { "End of Lease Cleaning" };
      };
    };

    public func compare(serviceType1 : ServiceType, serviceType2 : ServiceType) : Order.Order {
      toText(serviceType1).compare(toText(serviceType2));
    };
  };

  type Enquiry = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    suburb : Text;
    message : Text;
    serviceType : ServiceType;
    timestamp : Time.Time;
  };

  module Enquiry {
    public func compareByTimestamp(a : Enquiry, b : Enquiry) : Order.Order {
      Int.compare(a.timestamp, b.timestamp);
    };
  };

  let entries = Map.empty<Nat, Enquiry>();
  var nextId = 0;

  type NewEnquiry = {
    name : Text;
    email : Text;
    phone : Text;
    suburb : Text;
    message : Text;
    serviceType : ServiceType;
  };

  public shared ({ caller }) func submit(newEnquiry : NewEnquiry) : async () {
    validateInput(newEnquiry.name, newEnquiry.email, newEnquiry.phone, newEnquiry.suburb);

    let newEntry : Enquiry = {
      id = nextId;
      name = newEnquiry.name;
      email = newEnquiry.email;
      phone = newEnquiry.phone;
      suburb = newEnquiry.suburb;
      message = newEnquiry.message;
      serviceType = newEnquiry.serviceType;
      timestamp = Time.now();
    };

    entries.add(nextId, newEntry);
    nextId += 1;
  };

  public query ({ caller }) func getAllEntries() : async [Enquiry] {
    entries.values().toArray().sort(Enquiry.compareByTimestamp);
  };

  func validateInput(name : Text, email : Text, phone : Text, suburb : Text) {
    if (name.size() < 2) {
      Runtime.trap("Name must be at least 2 characters");
    };

    if (email.size() < 5 or not email.contains(#char '@')) {
      Runtime.trap("Invalid email address");
    };

    if (phone.size() < 10) {
      Runtime.trap("Phone number must be at least 10 characters");
    };

    if (suburb.size() < 2) {
      Runtime.trap("Suburb name must be at least 2 characters");
    };
  };
};

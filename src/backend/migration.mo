import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";

module {
  public type BookingRequest = {
    name : Text;
    phone : Text;
    email : Text;
    address : Text;
    vehicleType : Text;
    service : Text;
    date : Text;
    time : Text;
    notes : Text;
    timestamp : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  type OldActor = {};
  type NewActor = {
    bookings : Map.Map<Text, BookingRequest>;
    userProfiles : Map.Map<Principal, UserProfile>;
    accessControlState : AccessControl.AccessControlState;
  };

  public func run(old : OldActor) : NewActor {
    {
      bookings = Map.empty<Text, BookingRequest>();
      userProfiles = Map.empty<Principal, UserProfile>();
      accessControlState = AccessControl.initState();
    };
  };
};

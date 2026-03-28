import Map "mo:core/Map";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Initialize the access control state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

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
    timestamp : Time.Time;
  };

  public type UserProfile = {
    name : Text;
  };

  let bookings = Map.empty<Text, BookingRequest>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management functions (required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Booking submission - public access (anyone can submit)
  public shared ({ caller }) func submitBooking(booking : BookingRequest) : async () {
    let timestamp : Text = Time.now().toText();
    bookings.add(timestamp, booking);
  };

  // View all bookings - admin only
  public query ({ caller }) func getAllBookings() : async [BookingRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all bookings");
    };
    bookings.values().toArray();
  };
};

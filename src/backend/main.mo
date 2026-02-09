import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Instance system types
  type InstanceConfig = {
    provider : Text;
    model : Text;
    temperature : Float;
  };

  type Turn = {
    id : Nat;
    role : Text;
    message : Text;
    timestamp : Int;
  };

  type Session = {
    id : Text;
    title : Text;
    turns : [Turn];
    owner : Principal;
  };

  type MemoryItem = {
    id : Nat;
    content : Text;
  };

  type LogEntry = {
    timestamp : Int;
    message : Text;
  };

  // Per-user instance state
  type UserInstanceState = {
    sessions : Map.Map<Text, Session>;
    memory : Map.Map<Nat, MemoryItem>;
    config : ?InstanceConfig;
    logs : List.List<LogEntry>;
    turnsCounter : Nat;
    memoryCounter : Nat;
  };

  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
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

  public type ProductSpecification = {
    title : Text;
    subsections : [Subsection];
    lastUpdated : Int;
  };

  public type Section = { title : Text; content : Text };

  public type Subsection = {
    title : Text;
    content : Text;
    sections : [Section];
  };

  let specs = Map.empty<Text, ProductSpecification>();

  public shared ({ caller }) func upsertSpecification(spec : ProductSpecification) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can modify specifications");
    };
    let updatedSpec = { spec with lastUpdated = Time.now() };
    specs.add(spec.title, updatedSpec);
  };

  public query ({ caller }) func getSpecification(title : Text) : async ?ProductSpecification {
    specs.get(title);
  };

  public query ({ caller }) func getAllSpecifications() : async [ProductSpecification] {
    specs.values().toArray();
  };

  func initializeDefaultContent() {
    let defaultSection = { title = "Section 1"; content = "Section 1 content" };
    let defaultSubsection = {
      title = "Subsection 1";
      content = "Subsection 1 content";
      sections = [defaultSection];
    };
    let defaultSpec = {
      title = "Default Title";
      subsections = [defaultSubsection];
      lastUpdated = Time.now();
    };
    specs.add(defaultSpec.title, defaultSpec);
  };

  // Per-user instance system state (single-user, single-instance model)
  let userInstances = Map.empty<Principal, UserInstanceState>();

  func getUserInstance(caller : Principal) : UserInstanceState {
    switch (userInstances.get(caller)) {
      case (?instance) { instance };
      case (null) {
        let newInstance = {
          sessions = Map.empty<Text, Session>();
          memory = Map.empty<Nat, MemoryItem>();
          config = null;
          logs = List.empty<LogEntry>();
          turnsCounter = 0;
          memoryCounter = 0;
        };
        userInstances.add(caller, newInstance);
        newInstance;
      };
    };
  };

  func setUserInstance(caller : Principal, instance : UserInstanceState) {
    userInstances.add(caller, instance);
  };

  module Turn {
    public func compare(a : Turn, b : Turn) : Order.Order {
      Int.compare(a.timestamp, b.timestamp);
    };
  };

  // Instance API - all require user authentication
  public shared ({ caller }) func initInstanceConfig(config : InstanceConfig) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can initialize instance config");
    };
    let instance = getUserInstance(caller);
    let updatedInstance = { instance with config = ?config };
    setUserInstance(caller, updatedInstance);
  };

  public shared ({ caller }) func createSession(title : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create sessions");
    };
    let instance = getUserInstance(caller);
    let sessionId = title;
    let newSession = {
      id = sessionId;
      title;
      turns = [];
      owner = caller;
    };
    instance.sessions.add(sessionId, newSession);
    setUserInstance(caller, instance);
    sessionId;
  };

  public query ({ caller }) func listSessions() : async [Session] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can list sessions");
    };
    let instance = getUserInstance(caller);
    instance.sessions.values().toArray();
  };

  public query ({ caller }) func getSessionDetail(sessionId : Text) : async ?Session {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get session details");
    };
    let instance = getUserInstance(caller);
    switch (instance.sessions.get(sessionId)) {
      case (?session) {
        if (session.owner != caller) {
          Runtime.trap("Unauthorized: Can only access your own sessions");
        };
        ?session;
      };
      case (null) { null };
    };
  };

  public shared ({ caller }) func sendMessage(sessionId : Text, message : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };
    let instance = getUserInstance(caller);

    switch (instance.sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) {
        if (session.owner != caller) {
          Runtime.trap("Unauthorized: Can only send messages to your own sessions");
        };

        let newTurn = {
          id = instance.turnsCounter + 1;
          role = "user";
          message;
          timestamp = Time.now();
        };

        let updatedTurns = session.turns.concat([newTurn]);
        let updatedSession = {
          session with turns = updatedTurns;
        };
        instance.sessions.add(sessionId, updatedSession);

        let updatedInstance = {
          instance with turnsCounter = instance.turnsCounter + 1;
        };
        setUserInstance(caller, updatedInstance);
      };
    };
  };

  public query ({ caller }) func getMemory() : async [MemoryItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access memory");
    };
    let instance = getUserInstance(caller);
    instance.memory.values().toArray();
  };

  public shared ({ caller }) func updateProviderConfig(config : InstanceConfig) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update provider config");
    };
    let instance = getUserInstance(caller);
    let updatedInstance = { instance with config = ?config };
    setUserInstance(caller, updatedInstance);
  };

  public query ({ caller }) func testProviderConnection() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can test provider connection");
    };
    // Placeholder for future implementation
    true;
  };

  public query ({ caller }) func getLogs(offset : Nat, limit : Nat) : async [LogEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access logs");
    };
    let instance = getUserInstance(caller);
    let logsArray = instance.logs.toArray();
    if (offset >= logsArray.size()) { return [] };
    let end = if (offset + limit > logsArray.size()) {
      logsArray.size();
    } else { offset + limit };
    Array.tabulate<LogEntry>(end - offset, func(i) { logsArray[offset + i] });
  };
};

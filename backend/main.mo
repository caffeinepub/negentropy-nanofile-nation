import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type StressTestPreset = {
    id : Text;
    description : Text;
    taskCount : Nat;
    requestLimit : Nat;
    countRange : (Nat, Nat);
    principalCount : Nat;
    randomSeed : ?Nat;
    lifespan : Nat;
    delayRange : (Nat, Nat);
    workloadVar : ?Nat;
  };

  type RunSummary = {
    presetId : Text;
    description : Text;
    userCount : Nat;
    requestLimit : Nat;
    durationSeconds : Nat;
    clusterSize : Nat;
    maxLifespan : Nat;
    delayStats : {
      _min : Nat;
      _max : Nat;
      _avg : Nat;
    };
    responseStats : {
      _min : Nat;
      _max : Nat;
      _avg : Nat;
    };
    lifespanStats : {
      _min : Nat;
      _max : Nat;
      _avg : Nat;
    };
    counters : {
      tasksStarted : Nat;
      cleaned : Nat;
      abandoned : Nat;
      completed : Nat;
      expired : Nat;
    };
    metrics : {
      totalRequests : Nat;
      httpRequests : Nat;
      activeUsers : Nat;
      completedTasks : Nat;
      expiredTasks : Nat;
    };
    timestamp : Int;
    terminationReason : {
      #allTasksCleaned : Nat;
      #maxDurationReached : Nat;
      #mainActorTerminated : Nat;
    };
  };

  type StoredRecord = {
    metadata : Text;
    content : Text;
    timestamp : Int;
    clusterId : ?Text;
    networkId : ?Text;
    shardId : ?Text;
  };

  let runSummaries = Map.empty<Text, StoredRecord>();
  let userPresets = Map.empty<Text, StoredRecord>();

  func createRecord(metadata : Text, content : Text, clusterId : ?Text, networkId : ?Text, shardId : ?Text) : StoredRecord {
    {
      metadata;
      content;
      timestamp = 0;
      clusterId;
      networkId;
      shardId;
    };
  };

  public query ({ caller }) func getAllRunSummaries() : async [StoredRecord] {
    runSummaries.values().toArray();
  };

  public query ({ caller }) func getAllUserPresets() : async [StoredRecord] {
    userPresets.values().toArray();
  };

  public shared ({ caller }) func saveRunSummary(id : Text, metadata : Text, content : Text, clusterId : ?Text, networkId : ?Text, shardId : ?Text) : async () {
    switch (runSummaries.get(id)) {
      case (?_) {
        Runtime.trap("Record with this ID already exists, use update operation instead of create");
      };
      case (null) {
        let newRecord = createRecord(metadata, content, clusterId, networkId, shardId);
        runSummaries.add(id, newRecord);
      };
    };
  };

  public shared ({ caller }) func overwriteRunSummary(id : Text, metadata : Text, content : Text, clusterId : ?Text, networkId : ?Text, shardId : ?Text) : async () {
    let newRecord = createRecord(metadata, content, clusterId, networkId, shardId);
    runSummaries.add(id, newRecord);
  };

  public shared ({ caller }) func saveUserPreset(id : Text, metadata : Text, content : Text, clusterId : ?Text, networkId : ?Text, shardId : ?Text) : async () {
    switch (userPresets.get(id)) {
      case (?_) {
        Runtime.trap("Record with this ID already exists, use update operation instead of create");
      };
      case (null) {
        let newRecord = createRecord(metadata, content, clusterId, networkId, shardId);
        userPresets.add(id, newRecord);
      };
    };
  };

  public shared ({ caller }) func overwriteUserPreset(id : Text, metadata : Text, content : Text, clusterId : ?Text, networkId : ?Text, shardId : ?Text) : async () {
    let newRecord = createRecord(metadata, content, clusterId, networkId, shardId);
    userPresets.add(id, newRecord);
  };

  public shared ({ caller }) func deleteRunSummary(id : Text) : async () {
    runSummaries.remove(id);
  };

  public shared ({ caller }) func deleteUserPreset(id : Text) : async () {
    userPresets.remove(id);
  };
};

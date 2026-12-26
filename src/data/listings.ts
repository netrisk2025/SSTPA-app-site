/**
 * Excerpts from `GET /api/model/sysml` and `GET /api/model/kerml` for SYS_1.1.2_0
 * in the bundled FireSat example, exported from SSTPA Tools V3. Lines were removed
 * for length, and a `// ...` comment marks each cut. No line was rewritten.
 */
export const SYSML_LISTING = `#sstpa(schemaVersion = "7.0")
package 'Fire Detection Payload System Model' {
  private import 'SSTPA Profile'::'SSTPA Domain'::*;
  private import 'SSTPA Profile'::'SSTPA Metadata'::*;
  #system part <'SYS_1.1.2_0'> 'Fire Detection Payload' {
    doc Short /* Fire Detection Payload */
    attribute MissionAction = "Detect and report thermal anomalies";
    // ...
    state <'ST_1.1.2_2'> Imaging {
      doc Short /* Imaging */
      attribute Priority = 1;
      attribute ResidualRiskNote = "Cloud cover can hide small fires.";
      attribute StateSequence = 1;
    }
    // ...
  }
  transition first 'ST_1.1.2_2' then 'ST_1.1.2_3' {
    attribute GuardCondition = "Integrity check failed";
    attribute Rationale = "Maintain a known payload configuration.";
    attribute RequiredByCountermeasureHID = "CM_1.1.2_1";
    attribute TransitionKind = TransitionKindKind::COUNTERMEASURE_REQUIRED;
    attribute Trigger = "Unconfirmed provenance";
  }
  // ...
}`;

export const KERML_LISTING = `#sstpa(schemaVersion = "7.0")
package 'Fire Detection Payload Security Analysis' {
  private import 'SSTPA Profile'::'SSTPA Domain'::*;
  private import 'SSTPA Profile'::'SSTPA Metadata'::*;
  private import 'SSTPA Profile'::'SSTPA Associations'::*;
  private import 'Fire Detection Payload System Model'::*;
  // ...
  composite feature <'AST_1.1.2_1'> 'Fire Detection Telemetry' : Asset {
    doc Short /* Fire Detection Telemetry */
    feature :>> AssetType = AssetTypeKind::Organic;
    feature :>> Authenticity = true;
    feature :>> Availability = true;
    // ...
  }
  #externalref(framework = "ATT&CK", externalId = "T1565", sourceUri = "https://attack.mitre.org/techniques/T1565/")
  composite feature <'ATK_1.1.2_2'> 'Data Manipulation' : Attack {
    doc Short /* Data Manipulation */
    feature :>> AttackEventKind = "hostile";
    // ...
  }
  connector : HasLoss from 'AST_1.1.2_1' to 'LOS_1.1.2_1';
  connector : Blocks from 'CM_1.1.2_1' to 'ATK_1.1.2_3';
  // ...
}`;

/** Request body shape from docs/CONTRACTS.md, "Single ACID Commit Pipeline". */
export const COMMIT_LISTING = `POST /api/commit
{
  "toolId": "sstpa.main",
  "soiHID": "SYS_1.1.2_0",
  "expectedVersion": null,
  "dryRun": false,
  "createNodes": [{
    "tempId": "$1",
    "label": "Component",
    "parentId": "SYS_1.1.2_0",
    "parentRelType": "HAS_ELEMENT",
    "properties": { "Name": "..." }
  }],
  "updateNodes": [],
  "deleteNodes": [],
  "createRelationships": [],
  "updateRelationships": [],
  "deleteRelationships": []
}`;

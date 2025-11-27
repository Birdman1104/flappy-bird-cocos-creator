import { _decorator, Component, Label } from "cc";
const { ccclass, property } = _decorator;

@ccclass("Results")
export class Results extends Component {
  @property({
    type: Label,
    tooltip: "Current Score Label",
  })
  public scoreLabel: Label = null;
  @property({
    type: Label,
    tooltip: "Top Score Label",
  })
  public topScoreLabel: Label = null;
  @property({
    type: Label,
    tooltip: "Result end",
  })
  public resultEndLabel: Label = null;

  maxScore: number = 0;
  currentScore: number = 0;

  updateScore(score: number) {
    this.currentScore = score;

    this.scoreLabel.string = this.currentScore.toString();
  }

  resetScores() {
    this.updateScore(0);
    this.hideResults();
  }

  addScore() {
    this.updateScore(this.currentScore + 1);
  }

  showResults() {
    this.maxScore = Math.max(this.currentScore, this.maxScore);
    this.topScoreLabel.string = "Top Score: " + this.maxScore.toString();
    this.resultEndLabel.node.active = true;
    this.topScoreLabel.node.active = true;
  }

  hideResults() {
    this.topScoreLabel.node.active = false;
    this.resultEndLabel.node.active = false;
  }
}

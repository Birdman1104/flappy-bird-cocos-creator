import {
  _decorator,
  CCInteger,
  Collider2D,
  Component,
  Contact2DType,
  director,
  IPhysics2DContact,
  NodeEventType,
} from "cc";
import { Bird } from "./Bird";
import { BirdAudio } from "./BirdAudio";
import { Ground } from "./Ground";
import { PipePool } from "./PipePool";
import { Results } from "./Results";
const { ccclass, property } = _decorator;

@ccclass("GameControl")
export class GameControl extends Component {
  @property({
    type: Ground,
    tooltip: "Ground component is here",
  })
  public ground: Ground = null;

  @property({
    type: Results,
    tooltip: "Results",
  })
  public results: Results = null;

  @property({
    type: Bird,
    tooltip: "Bird",
  })
  public bird: Bird = null;

  @property({
    type: PipePool,
    tooltip: "Pipe Pool",
  })
  public pipeQueue: PipePool = null;

  @property({
    type: CCInteger,
    tooltip: "Ground speeds",
  })
  public groundSpeed: number = 300;

  @property({
    type: CCInteger,
    tooltip: "Pipe Speed",
  })
  public pipeSpeed: number = 200;

  @property({
    type: BirdAudio,
  })
  public birdAudio: BirdAudio = null;

  private isOver: boolean = true;

  protected onLoad(): void {
    this.initListeners();
    this.results.resetScores();
    director.pause();
  }

  passPipe() {
    this.birdAudio.onAudioQueue(1);
    this.results.addScore();
  }

  createPipe() {
    this.pipeQueue.addPool();
  }

  initListeners() {
    this.node.on(NodeEventType.TOUCH_START, this.onTouchStart, this);
  }

  private onTouchStart() {
    if (this.isOver) {
      this.resetGame();
      this.bird.resetBird();
      this.startGame();
    } else {
      this.bird.fly();
      this.birdAudio.onAudioQueue(0);
    }
  }

  startGame() {
    this.results.hideResults();
    director.resume();
  }

  gameOver() {
    this.birdAudio.onAudioQueue(3);

    this.isOver = true;
    this.results.showResults();
    director.pause();
  }

  resetGame() {
    this.isOver = false;
    this.results.resetScores();
    this.pipeQueue.reset();
    this.startGame();
  }

  contactGround() {
    let collider = this.bird.getComponent(Collider2D);
    if (collider) {
      collider.on(Contact2DType.BEGIN_CONTACT, this.beginContact, this);
    }
  }

  onBeginContact() {}

  beginContact(selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact | null) {
    this.bird.hitSomething = true;
    this.birdAudio.onAudioQueue(2);
  }

  birdStruck() {
    this.contactGround();

    if (this.bird.hitSomething) {
      this.gameOver();
    }
  }

  update() {
    if (!this.isOver) {
      this.birdStruck();
    }
  }
}

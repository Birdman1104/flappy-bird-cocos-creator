import { _decorator, Component, find, Node, screen, UITransform, Vec3 } from "cc";
const { ccclass, property } = _decorator;

const random = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min)) + min;
};

@ccclass("Pipes")
export class Pipes extends Component {
  @property({
    type: Node,
    tooltip: "Top Pipe",
  })
  public topPipe: Node = null;
  @property({
    type: Node,
    tooltip: "Bottom Pipe",
  })
  public bottomPipe: Node = null;

  public tempStartLocationTop = new Vec3(0, 0, 0);
  public tempStartLocationBottom = new Vec3(0, 0, 0);

  public scene = screen.windowSize;

  public game;
  public pipeSpeed: number;
  public tempSpeed: number;

  isPassed: boolean = false;

  protected onLoad(): void {
    this.game = find("GameControl").getComponent("GameControl");
    this.pipeSpeed = this.game.pipeSpeed;
    this.initPos();
  }

  initPos(): void {
    this.tempStartLocationTop.x = this.topPipe.getComponent(UITransform).width + this.scene.width;
    this.tempStartLocationBottom.x = this.bottomPipe.getComponent(UITransform).width + this.scene.width;

    let gap = random(90, 100);
    let topHeight = random(0, 450);

    this.tempStartLocationTop.y = topHeight;
    this.tempStartLocationBottom.y = topHeight - gap * 10;

    this.topPipe.setPosition(this.tempStartLocationTop);
    this.bottomPipe.setPosition(this.tempStartLocationBottom);
  }

  update(deltaTime: number) {
    this.tempSpeed = this.pipeSpeed * deltaTime;
    this.tempStartLocationTop = this.topPipe.getPosition();
    this.tempStartLocationBottom = this.bottomPipe.getPosition();

    this.tempStartLocationTop.x -= this.tempSpeed;
    this.tempStartLocationBottom.x -= this.tempSpeed;

    this.topPipe.setPosition(this.tempStartLocationTop);
    this.bottomPipe.setPosition(this.tempStartLocationBottom);

    if (!this.isPassed && this.topPipe.position.x <= 0) {
      this.isPassed = true;
      this.game.passPipe();
    }

    if (this.topPipe.position.x < -this.scene.width) {
      this.game.createPipe();
      this.destroy();
    }
  }
}

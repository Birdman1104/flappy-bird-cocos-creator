import { _decorator, Animation, CCFloat, Component, tween, Vec3 } from "cc";
const { ccclass, property } = _decorator;

@ccclass("Bird")
export class Bird extends Component {
  @property({
    type: CCFloat,
    tooltip: "Flight height",
  })
  public jumpHeight: number = 3.5;

  @property({
    type: CCFloat,
    tooltip: "Jump duration",
  })
  public jumpDuration: number = 3.5;

  public birdAnimation: Animation;
  public birdLocation: Vec3;

  public hitSomething: boolean = false;

  protected onLoad(): void {
    this.resetBird();

    this.birdAnimation = this.getComponent(Animation);
  }

  getVelocity(): Vec3 {
    return this.node.getPosition().subtract(this.birdLocation);
  }

  resetBird(): void {
    this.birdLocation = new Vec3(0, 0, 0);
    this.node.setPosition(this.birdLocation);
    this.hitSomething = false;
  }

  fly(): void {
    this.birdAnimation.stop();

    tween(this.node.position)
      .to(this.jumpDuration, new Vec3(this.node.position.x, this.node.position.y + this.jumpHeight, 0), {
        easing: "smooth",
        onUpdate: (target: Vec3, ratio: number) => {
          this.node.setPosition(target);
        },
      })
      .start();

    this.birdAnimation.play();
  }
}

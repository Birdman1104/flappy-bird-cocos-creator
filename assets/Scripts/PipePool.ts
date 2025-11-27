import { _decorator, Component, instantiate, Node, NodePool, Prefab } from "cc";
const { ccclass, property } = _decorator;

@ccclass("PipePool")
export class PipePool extends Component {
  @property({
    type: Prefab,
  })
  public prefabPipes = null;

  @property({
    type: Node,
  })
  public pipePoolHome;
  public createdPipe;

  public pool = new NodePool();

  initPool(): void {
    const initialCount = 3;
    for (let i = 0; i < initialCount; i++) {
      this.createdPipe = instantiate(this.prefabPipes);
      if (i === 0) {
        this.pipePoolHome.addChild(this.createdPipe);
      } else {
        this.pool.put(this.createdPipe);
      }
    }
  }

  addPool(): void {
    if (this.pool.size() > 0) {
      this.createdPipe = this.pool.get();
    } else {
      this.createdPipe = instantiate(this.prefabPipes);
    }
    this.pipePoolHome.addChild(this.createdPipe);
  }

  reset(): void {
    this.pipePoolHome.removeAllChildren();
    this.pool.clear();
    this.initPool();
  }
}

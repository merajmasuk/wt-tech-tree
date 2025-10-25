import {AfterViewInit, Component, ElementRef, HostListener, inject, ViewChild} from '@angular/core';
import {Edge, TechNode} from '../../models/tech-node.models';
import {TechTreeService} from '../../services/tech-tree.service';

@Component({
  selector: 'app-tech-tree',
  imports: [],
  templateUrl: './tech-tree.component.html',
  styleUrl: './tech-tree.component.scss',
})
export class TechTreeComponent implements AfterViewInit {
  private techTreeService = inject(TechTreeService);

  nodes!: TechNode[];
  edges!: Edge[];

  constructor() {
    this.techTreeService.getAllData().then((data) => {
      this.nodes = data.nodes;
      this.edges = data.edges;
    })
  }


// map node id -> DOM rect center
  nodeCenters = new Map<string, { x:number; y:number }>();


  @ViewChild('canvasWrapper', { static: true }) canvasWrapper!: ElementRef<HTMLDivElement>;
  @ViewChild('svgLayer', { static: true }) svgLayer!: ElementRef<SVGSVGElement>;


  ngAfterViewInit(): void {
// compute initial centers
    setTimeout(() => this.updateCenters(), 50);
  }


  @HostListener('window:resize') onResize() {
    this.updateCenters();
  }

  updateCenters() {
    this.nodeCenters.clear();
    const wrapper = this.canvasWrapper.nativeElement;
    for (const node of this.nodes) {
      const el = wrapper.querySelector(`[data-node-id="${node.id}"]`) as HTMLElement | null;
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const wrapRect = wrapper.getBoundingClientRect();
      const center = { x: rect.left - wrapRect.left + rect.width/2, y: rect.top - wrapRect.top + rect.height/2 };
      this.nodeCenters.set(node.id, center);
    }
    this.drawEdges();
  }


  drawEdges() {
    const svg = this.svgLayer.nativeElement;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const bounds = this.canvasWrapper.nativeElement.getBoundingClientRect();
    svg.setAttribute('width', String(bounds.width));
    svg.setAttribute('height', String(bounds.height));


    for (const e of this.edges) {
      const a = this.nodeCenters.get(e.from);
      const b = this.nodeCenters.get(e.to);
      if (!a || !b) continue;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
// simple cubic curve control points
      const dx = Math.abs(b.x - a.x);
      const cp1x = a.x + dx/2;
      const cp2x = b.x - dx/2;
      const d = `M ${a.x} ${a.y} C ${cp1x} ${a.y} ${cp2x} ${b.y} ${b.x} ${b.y}`;
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', '#2fa7ff');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('opacity','0.9');
      svg.appendChild(path);
    }
  }


// helper to group nodes by rank, used by template
  ranks() {
    const map = new Map<number, TechNode[]>();
    for (const n of this.nodes) {
      if (!map.has(n.rank)) map.set(n.rank, []);
      map.get(n.rank)!.push(n);
    }
// sort ranks ascending
    return Array.from(map)
      .sort((a,b) => a[0]-b[0])
      .map(([rank,nodes]) => ({rank, nodes: nodes.sort((x,y)=>x.col-y.col) }));
  }
}

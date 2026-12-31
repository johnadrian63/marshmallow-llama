import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureSidebar } from "./feature-sidebar";

describe("FeatureSidebar", () => {
    let component: FeatureSidebar;
    let fixture: ComponentFixture<FeatureSidebar>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureSidebar],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureSidebar);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});

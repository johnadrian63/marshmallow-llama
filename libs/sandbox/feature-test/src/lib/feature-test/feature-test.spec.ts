import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureTest } from "./feature-test";

describe("FeatureTest", () => {
    let component: FeatureTest;
    let fixture: ComponentFixture<FeatureTest>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureTest],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureTest);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
